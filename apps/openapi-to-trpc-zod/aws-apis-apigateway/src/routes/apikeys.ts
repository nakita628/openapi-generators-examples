import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        position: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        name: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
        includeValues: z.boolean().exactOptional(),
      }),
    )
    .output(ApiKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the ApiKey.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the ApiKey.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Specifies whether the ApiKey can be used by callers.' })
          .exactOptional(),
        generateDistinctId: z
          .boolean()
          .meta({
            description:
              'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'Specifies a value of the API key.' })
          .exactOptional(),
        stageKeys: z
          .array(StageKeySchema)
          .meta({
            description:
              'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({
            description:
              'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysApiKey: t.procedure
    .input(z.object({ api_Key: z.string(), includeValue: z.boolean().exactOptional() }))
    .output(ApiKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysApiKey: t.procedure.input(z.object({ api_Key: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApikeysApiKey: t.procedure
    .input(
      z.object({
        api_Key: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
      }),
    )
    .output(ApiKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
