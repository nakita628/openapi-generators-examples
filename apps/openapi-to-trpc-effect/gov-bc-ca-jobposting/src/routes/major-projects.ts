import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MajorProjectSchema } from '../components'

const t = initTRPC.create()

export const majorProjectsRouter = t.router({
  getMajorProjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(MajorProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
