import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetEffectivePermissionsForPathResponseSchema } from '../components'

const t = initTRPC.create()

export const GetEffectivePermissionsForPathRouter = t.router({
  postGetEffectivePermissionsForPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          CatalogId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            }),
          ),
          ResourceArn: Schema.String.annotate({
            description:
              'The Amazon Resource Name (ARN) of the resource for which you want to get permissions.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetEffectivePermissionsForPathResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
