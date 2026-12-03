import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('apiGeneralInformations').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            availableVersions: Schema.Array(ApiVersionsSchema),
            documentation: Schema.String.annotate({
              description: 'Link to Rudder API description',
            }),
            endpoints: Schema.Array(ApiEndpointsSchema),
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
  getInfoDetailsEndpointName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointName: Schema.String.annotate({ jsonSchemaExamples: ['listAcceptedNodes'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('apiInformations').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            documentation: Schema.String.annotate({
              description: 'Link to Rudder API description',
            }),
            endpointName: Schema.String.annotate({
              description: 'The endpoint name as key and the endpoint description as value',
            }),
            endpoints: Schema.Array(
              Schema.Struct({
                httpVerb: Schema.optionalKey(Schema.Unknown),
                version: Schema.optionalKey(ApiVersionSchema),
              }).annotate({
                description: 'Supported path and version for that endpoint',
                jsonSchemaExamples: [
                  '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                ],
              }),
            ),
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
  getInfoSectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sectionId: Schema.String.annotate({ jsonSchemaExamples: ['nodes'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('apiSubInformations').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            availableVersions: Schema.Array(ApiVersionsSchema),
            documentation: Schema.String.annotate({
              description: 'Link to Rudder API description',
            }),
            endpoints: Schema.Array(ApiEndpointsSchema),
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
})
