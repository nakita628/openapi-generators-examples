import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActionHelpResponseSchema,
  DescribeActionResponseSchema,
  DescribeServiceResponseSchema,
  ListActionsResponseSchema,
  ListServicesResponseSchema,
  LoginResponseSchema,
  LogoutResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1ActionsServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ListActionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActionsServiceIdActionIdExec: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serviceId: Schema.String,
          actionId: Schema.String,
          action_specific_property1: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
            }),
          ),
          action_specific_property2: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
            }),
          ),
          'osdb:body_data_encoding': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
            }),
          ),
          'osdb:body_data_raw': Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
            }),
          ),
          'osdb:body_data_src_url': Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
            }),
          ),
          'osdb:output_type': Schema.optionalKey(
            Schema.Literals(['url_only', 'generate_rdf', 'display_rdf']).annotate({
              description:
                'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
            }),
          ),
          'osdb:response_format': Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionIdHelp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serviceId: Schema.String, actionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionHelpResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Login: t.procedure.output(Schema.toStandardSchemaV1(LoginResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Logout: t.procedure.output(Schema.toStandardSchemaV1(LogoutResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Services: t.procedure
    .output(Schema.toStandardSchemaV1(ListServicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Services: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_description_url: Schema.String.annotate({
            description: 'The URL of the resource containing the service description to load.',
          }),
          service_moniker: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.String.annotate({ description: 'The path of the REST API method' }),
          method: Schema.String.annotate({ description: 'The name of the REST API method' }),
          response: Schema.String.annotate({ description: 'Confirmation message' }),
          status: Schema.Literal('success').pipe(
            Schema.withDecodingDefault(Effect.succeed('success')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DescribeServiceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServicesServiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.String.annotate({ description: 'The path of the REST API method' }),
          method: Schema.String.annotate({ description: 'The name of the REST API method' }),
          response: Schema.String.annotate({ description: 'Confirmation message' }),
          status: Schema.Literal('success').pipe(
            Schema.withDecodingDefault(Effect.succeed('success')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
