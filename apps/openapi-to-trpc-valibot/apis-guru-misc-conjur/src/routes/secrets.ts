import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  ResourceVersionSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecrets: t.procedure
    .input(
      v.object({
        variable_ids: v.pipe(
          v.string(),
          v.description(
            'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
          ),
          v.metadata({ examples: ['myorg:variable:secret1,myorg:variable:secret1'] }),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            { 'myorg:variable:secret1': 'secret1Value', 'myorg:variable:secret2': 'secret2Value' },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretsAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        version: v.optional(ResourceVersionSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsAccountKindIdentifier: t.procedure
    .input(
      v.object({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        expirations: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
