import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApiKeySchema,
  ApiKeysSchema,
  PatchOperationSchema,
  StageKeySchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      v.partial(
        v.object({
          position: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          name: v.string(),
          customerId: v.string(),
          includeValues: v.boolean(),
        }),
      ),
    )
    .output(ApiKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the ApiKey.')),
          description: v.pipe(v.string(), v.description('The description of the ApiKey.')),
          enabled: v.pipe(
            v.boolean(),
            v.description('Specifies whether the ApiKey can be used by callers.'),
          ),
          generateDistinctId: v.pipe(
            v.boolean(),
            v.description(
              'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
            ),
          ),
          value: v.pipe(v.string(), v.description('Specifies a value of the API key.')),
          stageKeys: v.pipe(
            v.array(StageKeySchema),
            v.description(
              'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
            ),
          ),
          customerId: v.pipe(
            v.string(),
            v.description(
              'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
            ),
          ),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            ),
          ),
        }),
      ),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysApiKey: t.procedure
    .input(v.object({ api_Key: v.string(), includeValue: v.optional(v.boolean()) }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysApiKey: t.procedure.input(v.object({ api_Key: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApikeysApiKey: t.procedure
    .input(
      v.object({
        api_Key: v.string(),
        patchOperations: v.optional(
          v.pipe(
            v.array(PatchOperationSchema),
            v.description(
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            ),
          ),
        ),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
