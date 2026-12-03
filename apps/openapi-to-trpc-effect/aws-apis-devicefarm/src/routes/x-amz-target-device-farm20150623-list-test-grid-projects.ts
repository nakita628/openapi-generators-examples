import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListTestGridProjectsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListTestGridProjectsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListTestGridProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResult: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTestGridProjectsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
