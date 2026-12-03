import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CidrBlockAndDescriptionSchema,
  KeyValueConnectionInfoSchema,
  KeyValueDetailSchema,
  KeyValuePOSTInputSchema,
  KeyValuePlanSchema,
  KeyValueWithCursorSchema,
  MaxmemoryPolicySchema,
  PersistenceModeSchema,
  RegionSchema,
} from '../components'

const t = initTRPC.create()

export const keyValueRouter = t.router({
  getKeyValue: t.procedure
    .input(
      z.object({
        name: z.array(z.string()).exactOptional(),
        region: z.array(RegionSchema).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        updatedBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        ownerId: z.array(z.string()).exactOptional(),
        environmentId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(KeyValueWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeyValue: t.procedure
    .input(KeyValuePOSTInputSchema)
    .output(KeyValueDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeyValueRedisId: t.procedure
    .input(z.object({ redisId: z.string() }))
    .output(KeyValueDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeyValueRedisId: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchKeyValueRedisId: t.procedure
    .input(
      z.object({
        redisId: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the Key Value instance' })
          .exactOptional(),
        plan: KeyValuePlanSchema.exactOptional(),
        maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
        persistenceMode: PersistenceModeSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
      }),
    )
    .output(KeyValueDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeyValueRedisIdConnectionInfo: t.procedure
    .input(z.object({ redisId: z.string() }))
    .output(KeyValueConnectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeyValueRedisIdSuspend: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postKeyValueRedisIdResume: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
