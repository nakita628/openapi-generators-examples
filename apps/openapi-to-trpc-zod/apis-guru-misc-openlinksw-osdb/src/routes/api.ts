import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ serviceId: z.string() }))
    .output(ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionId: t.procedure
    .input(z.object({ serviceId: z.string(), actionId: z.string() }))
    .output(DescribeActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActionsServiceIdActionIdExec: t.procedure
    .input(
      z.object({
        serviceId: z.string(),
        actionId: z.string(),
        action_specific_property1: z
          .string()
          .meta({
            description:
              'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
          })
          .exactOptional(),
        action_specific_property2: z
          .string()
          .meta({
            description:
              'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
          })
          .exactOptional(),
        'osdb:body_data_encoding': z
          .string()
          .meta({
            description:
              'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
          })
          .exactOptional(),
        'osdb:body_data_raw': z
          .string()
          .meta({
            description:
              'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
          })
          .exactOptional(),
        'osdb:body_data_src_url': z
          .url()
          .meta({
            description:
              'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
          })
          .exactOptional(),
        'osdb:output_type': z
          .enum(['url_only', 'generate_rdf', 'display_rdf'])
          .meta({
            description:
              'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
          })
          .exactOptional(),
        'osdb:response_format': z
          .string()
          .meta({
            description:
              "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionIdHelp: t.procedure
    .input(z.object({ serviceId: z.string(), actionId: z.string() }))
    .output(ActionHelpResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Login: t.procedure.output(LoginResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Logout: t.procedure.output(LogoutResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Services: t.procedure.output(ListServicesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Services: t.procedure
    .input(
      z.object({
        service_description_url: z
          .string()
          .meta({
            description: 'The URL of the resource containing the service description to load.',
          }),
        service_moniker: z
          .string()
          .meta({
            description:
              'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        api: z.string().meta({ description: 'The path of the REST API method' }),
        method: z.string().meta({ description: 'The name of the REST API method' }),
        response: z.string().meta({ description: 'Confirmation message' }),
        status: z.literal('success').default('success'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(DescribeServiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServicesServiceId: t.procedure
    .input(z.object({ serviceId: z.string() }))
    .output(
      z.object({
        api: z.string().meta({ description: 'The path of the REST API method' }),
        method: z.string().meta({ description: 'The name of the REST API method' }),
        response: z.string().meta({ description: 'Confirmation message' }),
        status: z.literal('success').default('success'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
