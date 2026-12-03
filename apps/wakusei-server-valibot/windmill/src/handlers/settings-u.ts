import { os } from '@orpc/server'

export const getSettingsURuffConfig = os
  .route({
    method: 'GET',
    path: '/settings_u/ruff_config',
    tags: ['setting'],
    summary: 'get instance ruff config (unauthenticated)',
    description:
      'Returns the instance-level ruff.toml content as plain text.\nIntentionally unauthenticated so the LSP extra container can poll it\nacross any deployment topology. Responds with an empty body when the\ninstance config is unset. Ruff configuration is lint/format policy,\nnot a credential.\n',
    successDescription: 'ruff.toml content (may be empty)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
