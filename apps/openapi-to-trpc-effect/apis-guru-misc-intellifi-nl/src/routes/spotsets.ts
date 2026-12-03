import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResponseDefaultResourceSchema, SpotSetCreateSchema, SpotSetSchema } from '../components'

const t = initTRPC.create()

export const spotsetsRouter = t.router({
  getSpotsets: t.procedure.output(Schema.toStandardSchemaV1(SpotSetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSpotsets: t.procedure
    .input(Schema.toStandardSchemaV1(SpotSetCreateSchema))
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpotSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          delete: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResponseDefaultResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
