import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProjectEntitySchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(ProjectEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure.output(ProjectEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ProjectEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ProjectEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
