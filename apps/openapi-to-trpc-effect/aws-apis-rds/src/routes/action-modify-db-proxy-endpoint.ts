import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBProxyEndpointRouter = t.router({
  getActionModifyDBProxyEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBProxyEndpointName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ),
          NewDBProxyEndpointName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          ),
          VpcSecurityGroupIds: Schema.optionalKey(Schema.Array(StringSchema)),
          Action: Schema.Literal('ModifyDBProxyEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBProxyEndpoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBProxyEndpoint'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
