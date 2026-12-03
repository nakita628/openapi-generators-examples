import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListOrganizationServiceAccessStatusResponseSchema,
  StartOrganizationServiceAccessUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsServiceAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationServiceAccessStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsServiceAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The action to take for the update request. This can be either <code>ENABLE</code> or <code>DISABLE</code>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartOrganizationServiceAccessUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
