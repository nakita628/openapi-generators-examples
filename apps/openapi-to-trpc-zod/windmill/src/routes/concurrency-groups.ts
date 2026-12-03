import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConcurrencyGroupSchema } from '../components'

const t = initTRPC.create()

export const concurrencyGroupsRouter = t.router({
  getConcurrencyGroupsList: t.procedure.output(z.array(ConcurrencyGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteConcurrencyGroupsPruneConcurrencyId: t.procedure
    .input(z.object({ concurrency_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKey: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConcurrencyGroupsIdKeyStatus: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z
        .object({
          key: z.string(),
          deferred_from: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
            })
            .exactOptional(),
          released_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
            })
            .exactOptional(),
        })
        .nullable(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
