import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const AssociationsRouter = t.router({
  getAssociationsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ObjectId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'],
          }),
          pagesize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).annotate({
              jsonSchemaExamples: [50],
            }),
          ),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              jsonSchemaExamples: [2],
            }),
          ),
          sort: Schema.Literals(['Name', 'Size', 'CreatedDateUtc', 'AssociationDateUtc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('CreatedDateUtc')))
            .annotate({ jsonSchemaExamples: ['Associations/{ObjectId}?sort=CreatedDateUtc'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({
              jsonSchemaExamples: ['Associations/{ObjectId}?sort=CreatedDateUtc&direction=DESC'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssociationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ObjectIds: Schema.Array(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1270bf7c-5d18-473a-9231-1e36c4bd33ed'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({
          jsonSchemaExamples: [
            '{ "19d4fc59-e799-410f-912b-03d4ab294d73": 2, "82195976-5175-45d4-926e-807ff10892e7": 1, "a8547af2-2900-4879-98b8-f1a780c78feb": 0}',
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
