import { os } from '@orpc/server'
import * as z from 'zod'

export const getOidcSigningStatus = os
  .route({
    method: 'GET',
    path: '/oidc/signing_status',
    tags: ['oidc'],
    summary: 'what signs OIDC tokens and the keys the JWKS serves (ee only, superadmin)',
    successDescription: 'OIDC signing status',
  })
  .output(
    z.object({
      mode: z.enum(['database', 'file', 'external']),
      keys: z.array(
        z.object({
          kid: z.string().exactOptional(),
          alg: z.string(),
          state: z.enum(['pending', 'active', 'retired', 'published']),
          source: z.enum(['signer', 'database', 'file', 'publish_dir']),
        }),
      ),
      signer: z
        .object({
          last_refresh_success: z.iso.datetime({ offset: true }).exactOptional(),
          last_refresh_error: z.string().exactOptional(),
          breaker: z.enum(['closed', 'open', 'half_open']),
          max_rps: z.number(),
          current_rps: z.number(),
          keys_from_store: z
            .boolean()
            .meta({
              description:
                'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
            })
            .exactOptional(),
          tls_files_error: z
            .string()
            .meta({ description: 'why the mTLS files on disk are not the ones in use' })
            .exactOptional(),
        })
        .meta({ description: 'set when an external signer is configured' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
