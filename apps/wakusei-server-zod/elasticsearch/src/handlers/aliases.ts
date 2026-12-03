import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
  TypesDurationSchema,
} from '../components'

export const postAliases = os
  .route({
    method: 'POST',
    path: '/_aliases',
    tags: ['indices'],
    summary: 'Update aliases and delete indices atomically',
    description:
      'Applies one or more actions in a single request:\n\n- Add a data stream or index to an alias.\n- Remove a data stream or index from an alias.\n- Delete an index in that same request, so the deletion and the alias changes are applied together.\n\nFor example, you can replace an index with an alias of the same name.\n\nNOTE: Every `remove_index` action in the request runs first, before any `add` or `remove` actions, no matter where it sits in the `actions` array.\n\n## Required authorization\n\n* Index privileges: `manage`\n',
  })
  .input(
    z.object({
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      actions: z
        .array(IndicesUpdateAliasesActionSchema)
        .meta({ description: 'Actions to perform.' })
        .exactOptional(),
    }),
  )
  .output(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
