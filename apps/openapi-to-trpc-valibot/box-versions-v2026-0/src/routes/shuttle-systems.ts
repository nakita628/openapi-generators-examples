import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShuttleAgentCredentialsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSystemsRouter = t.router({
  getShuttleSystems: t.procedure
    .input(
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
    )
    .output(ShuttleSystemsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystems: t.procedure
    .input(ShuttleSystemCreateRequestSchema)
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSystemsShuttleSystemId: t.procedure
    .input(v.object({ shuttle_system_id: v.string() }))
    .output(ShuttleSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSystemsShuttleSystemId: t.procedure
    .input(
      v.object({
        shuttle_system_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The updated display name for the shuttle system.'),
            v.metadata({ examples: ['NYC File Server (Primary)'] }),
          ),
        ),
      }),
    )
    .output(ShuttleSystemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSystemsShuttleSystemId: t.procedure
    .input(v.object({ shuttle_system_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSystemsShuttleSystemIdIssueRegistrationToken: t.procedure
    .input(v.object({ shuttle_system_id: v.string() }))
    .output(ShuttleAgentCredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
