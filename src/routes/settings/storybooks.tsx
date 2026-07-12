import { useForm } from '@tanstack/react-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { BookOpen, LoaderCircle, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { z } from 'zod';

import { apiGet, apiPost } from '@/lib/api-client';
import { m } from '@/paraglide/messages.js';
import { getLocale } from '@/paraglide/runtime.js';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type StoryPage = { page: number; text: string; illustrationPrompt: string };
type Storybook = {
  id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
  content: { style: string; moral: string; pages: StoryPage[] };
};

const schema = z.object({
  idea: z.string().min(8).max(600),
  childName: z.string().max(40),
  ageRange: z.enum(['3-5', '6-8', '9-12']),
  style: z.enum(['watercolor', 'paper-cut', 'cartoon', 'bedtime']),
});

function StorybooksPage() {
  const queryClient = useQueryClient();
  const booksQuery = useQuery({
    queryKey: ['storybooks'],
    queryFn: () => apiGet<Storybook[]>('/api/storybooks'),
  });
  const createMutation = useMutation({
    mutationFn: (value: z.infer<typeof schema>) =>
      apiPost<Storybook>('/api/storybooks', {
        ...value,
        language: getLocale() === 'zh' ? 'zh' : 'en',
      }),
    onSuccess: (book) => {
      toast.success(m['settings.storybooks.created']());
      queryClient.setQueryData<Storybook[]>(['storybooks'], (old = []) => [
        book,
        ...old,
      ]);
    },
    onError: (error: Error) => toast.error(error.message),
  });
  const form = useForm({
    defaultValues: {
      idea: '',
      childName: '',
      ageRange: '3-5' as const,
      style: 'watercolor' as const,
    },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => createMutation.mutateAsync(value),
  });
  const latest = booksQuery.data?.[0];

  return (
    <div className="space-y-8 p-4 md:p-6">
      <div>
        <Badge variant="secondary" className="mb-3 gap-1">
          <Sparkles className="size-3" />
          {m['settings.storybooks.badge']()}
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight">
          {m['settings.storybooks.title']()}
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          {m['settings.storybooks.description']()}
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-[380px_1fr]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>{m['settings.storybooks.form_title']()}</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                form.handleSubmit();
              }}
            >
              <form.Field name="idea">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor="idea">
                      {m['settings.storybooks.idea']()}
                    </Label>
                    <Textarea
                      id="idea"
                      rows={5}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder={m['settings.storybooks.idea_placeholder']()}
                    />
                  </div>
                )}
              </form.Field>
              <form.Field name="childName">
                {(field) => (
                  <div className="space-y-2">
                    <Label htmlFor="childName">
                      {m['settings.storybooks.child_name']()}
                    </Label>
                    <Input
                      id="childName"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder={m[
                        'settings.storybooks.child_name_placeholder'
                      ]()}
                    />
                  </div>
                )}
              </form.Field>
              <div className="grid grid-cols-2 gap-4">
                <form.Field name="ageRange">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor="ageRange">
                        {m['settings.storybooks.age']()}
                      </Label>
                      <select
                        id="ageRange"
                        className="border-input bg-background h-9 w-full rounded-lg border px-3 text-sm"
                        value={field.state.value}
                        onChange={(e) =>
                          field.handleChange(
                            e.target.value as '3-5' | '6-8' | '9-12'
                          )
                        }
                      >
                        <option value="3-5">3–5</option>
                        <option value="6-8">6–8</option>
                        <option value="9-12">9–12</option>
                      </select>
                    </div>
                  )}
                </form.Field>
                <form.Field name="style">
                  {(field) => (
                    <div className="space-y-2">
                      <Label htmlFor="style">
                        {m['settings.storybooks.style']()}
                      </Label>
                      <select
                        id="style"
                        className="border-input bg-background h-9 w-full rounded-lg border px-3 text-sm"
                        value={field.state.value}
                        onChange={(e) =>
                          field.handleChange(
                            e.target.value as
                              | 'watercolor'
                              | 'paper-cut'
                              | 'cartoon'
                              | 'bedtime'
                          )
                        }
                      >
                        <option value="watercolor">
                          {m['settings.storybooks.style_watercolor']()}
                        </option>
                        <option value="paper-cut">
                          {m['settings.storybooks.style_paper']()}
                        </option>
                        <option value="cartoon">
                          {m['settings.storybooks.style_cartoon']()}
                        </option>
                        <option value="bedtime">
                          {m['settings.storybooks.style_bedtime']()}
                        </option>
                      </select>
                    </div>
                  )}
                </form.Field>
              </div>
              <Button
                type="submit"
                className="w-full gap-2"
                disabled={createMutation.isPending}
              >
                {createMutation.isPending ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <Sparkles className="size-4" />
                )}
                {createMutation.isPending
                  ? m['settings.storybooks.generating']()
                  : m['settings.storybooks.generate']()}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-5">
          {latest ? (
            <>
              <div>
                <h2 className="font-serif text-3xl">{latest.title}</h2>
                <p className="text-muted-foreground mt-1">
                  {latest.description}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {latest.content.pages.map((page) => (
                  <Card key={page.page} className="overflow-hidden">
                    <div className="from-primary/15 via-accent to-secondary flex aspect-[4/3] items-center justify-center bg-gradient-to-br">
                      <BookOpen
                        className="text-primary/40 size-14"
                        strokeWidth={1.2}
                      />
                    </div>
                    <CardContent className="pt-5">
                      <span className="text-muted-foreground text-xs tracking-widest uppercase">
                        {m['settings.storybooks.page']({ number: page.page })}
                      </span>
                      <p className="mt-2 leading-relaxed">{page.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="py-6">
                  <p className="text-xs tracking-widest uppercase opacity-70">
                    {m['settings.storybooks.moral']()}
                  </p>
                  <p className="mt-2 font-serif text-xl">
                    {latest.content.moral}
                  </p>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="border-border bg-muted/30 flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed p-8 text-center">
              <BookOpen
                className="text-primary/40 size-16"
                strokeWidth={1.25}
              />
              <h2 className="mt-5 text-xl font-medium">
                {m['settings.storybooks.empty_title']()}
              </h2>
              <p className="text-muted-foreground mt-2 max-w-sm text-sm">
                {m['settings.storybooks.empty_description']()}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute('/settings/storybooks')({
  component: StorybooksPage,
});
