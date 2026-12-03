import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SecretsSchema } from '../components'

const t = initTRPC.create()

export const secretRouter = t.router({
  getSecret: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getAllSecrets').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            secrets: Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'The description of the secret to identify it more easily',
                  jsonSchemaExamples: ['Password of my super secret user account'],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the secret used as a reference on the value',
                  jsonSchemaExamples: ['secret-password'],
                }),
              }),
            ).annotate({ description: 'List of API version and status' }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSecret: t.procedure
    .input(Schema.toStandardSchemaV1(SecretsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('addSecret').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            secrets: Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'The description of the secret to identify it more easily',
                  jsonSchemaExamples: ['Password of my super secret user account'],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the secret used as a reference on the value',
                  jsonSchemaExamples: ['secret-password'],
                }),
              }),
            ).annotate({ description: 'List of API version and status' }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecret: t.procedure
    .input(Schema.toStandardSchemaV1(SecretsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateSecret').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            secrets: Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'The description of the secret to identify it more easily',
                  jsonSchemaExamples: ['Password of my super secret user account'],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the secret used as a reference on the value',
                  jsonSchemaExamples: ['secret-password'],
                }),
              }),
            ).annotate({ description: 'List of API version and status' }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecretName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getSecret').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            secrets: Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'The description of the secret to identify it more easily',
                  jsonSchemaExamples: ['Password of my super secret user account'],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the secret used as a reference on the value',
                  jsonSchemaExamples: ['secret-password'],
                }),
              }),
            ).annotate({ description: 'List of API version and status' }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSecretName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('deleteSecret').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            secrets: Schema.Array(
              Schema.Struct({
                description: Schema.String.annotate({
                  description: 'The description of the secret to identify it more easily',
                  jsonSchemaExamples: ['Password of my super secret user account'],
                }),
                name: Schema.String.annotate({
                  description: 'The name of the secret used as a reference on the value',
                  jsonSchemaExamples: ['secret-password'],
                }),
              }),
            ).annotate({ description: 'List of API version and status' }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
