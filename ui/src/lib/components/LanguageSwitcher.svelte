<!-- SPDX-License-Identifier: GPL-3.0-or-later -->
<script>
  import LanguagesIcon from '@lucide/svelte/icons/languages';
  import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '$lib/components/ui/select/index.js';
  import { LANGUAGES, language, setLanguage, strings as t } from '$lib/strings.js';

  let value = $state(language);
</script>

<Select
  type="single"
  bind:value
  items={LANGUAGES}
  onValueChange={(next) => {
    if (next && next !== language) setLanguage(next);
  }}
>
  <SelectTrigger class="w-auto gap-1.5" aria-label={t.app.language} title={t.app.language}>
    <LanguagesIcon class="size-4" />
    <SelectValue placeholder={t.app.language} />
  </SelectTrigger>
  <SelectContent>
    {#each LANGUAGES as option (option.value)}
      <SelectItem value={option.value} label={option.label}>
        {option.label}
      </SelectItem>
    {/each}
  </SelectContent>
</Select>
