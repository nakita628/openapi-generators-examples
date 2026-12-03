import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetTargetResourceTypeResponseSchema,
  ListTargetResourceTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const targetResourceTypesRouter = t.router({
  getTargetResourceTypesResourceType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resourceType: Schema.String.check(
            Schema.isPattern(/[\S]+/),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetTargetResourceTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTargetResourceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\S]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTargetResourceTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
