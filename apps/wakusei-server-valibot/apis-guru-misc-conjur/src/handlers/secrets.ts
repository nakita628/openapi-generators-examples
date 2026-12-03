import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  ResourceVersionSchema,
} from '../components'

export const getSecrets = os
  .route({
    method: 'GET',
    path: '/secrets',
    tags: ['secrets'],
    summary: 'Fetch multiple secrets',
    description:
      'Fetches multiple secret values in one invocation. It’s faster to fetch secrets in batches than to fetch them one at a time.',
    successDescription: 'The batch secret values',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecretsAccountKindIdentifier = os
  .route({
    method: 'GET',
    path: '/secrets/{account}/{kind}/{identifier}',
    tags: ['secrets'],
    summary: 'Fetches the value of a secret from the specified Secret.',
    description:
      'Fetches the value of a secret from the specified Secret. The latest version\nwill be retrieved unless the version parameter is specified. The twenty most recent secret versions are retained.\n\nThe secret data is returned in the response body.\n\nNote: Conjur will allow you to add a secret to any resource, but the best practice is to store\nand retrieve secret data only using Secret resources.\n',
    successDescription: 'The secret value was added successfully',
  })
  .input(
    v.object({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      version: v.optional(ResourceVersionSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecretsAccountKindIdentifier = os
  .route({
    method: 'POST',
    path: '/secrets/{account}/{kind}/{identifier}',
    tags: ['secrets'],
    summary: 'Creates a secret value within the specified variable.',
    description:
      'Creates a secret value within the specified Secret.\n\n\nNote: Conjur will allow you to add a secret to any resource, but the\nbest practice is to store and retrieve secret data only using Secret resources.\n',
    successStatus: 201,
    successDescription: 'The secret value was added successfully',
  })
  .input(
    v.object({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
      expirations: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
