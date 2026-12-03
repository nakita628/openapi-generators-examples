import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CidrBlockAndDescriptionSchema,
  MaxmemoryPolicySchema,
  PersistenceModeSchema,
  RedisConnectionInfoSchema,
  RedisDetailSchema,
  RedisPOSTInputSchema,
  RedisPlanSchema,
  RedisWithCursorSchema,
  RegionSchema,
} from '../components'

const t = initTRPC.create()

export const redisRouter = t.router({
  getRedis: t.procedure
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
    .output(z.array(RedisWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRedis: t.procedure
    .input(RedisPOSTInputSchema)
    .output(RedisDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRedisRedisId: t.procedure
    .input(z.object({ redisId: z.string() }))
    .output(RedisDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRedisRedisId: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRedisRedisId: t.procedure
    .input(
      z.object({
        redisId: z.string(),
        name: z.string().meta({ description: 'The name of the Redis instance' }).exactOptional(),
        plan: RedisPlanSchema.exactOptional(),
        maxmemoryPolicy: MaxmemoryPolicySchema.exactOptional(),
        persistenceMode: PersistenceModeSchema.exactOptional(),
        ipAllowList: z.array(CidrBlockAndDescriptionSchema).exactOptional(),
      }),
    )
    .output(RedisDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRedisRedisIdConnectionInfo: t.procedure
    .input(z.object({ redisId: z.string() }))
    .output(RedisConnectionInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRedisRedisIdSuspend: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRedisRedisIdResume: t.procedure.input(z.object({ redisId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
