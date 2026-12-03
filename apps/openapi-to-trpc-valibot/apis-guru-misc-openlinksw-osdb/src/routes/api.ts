import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ serviceId: v.string() }))
    .output(ListActionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionId: t.procedure
    .input(v.object({ serviceId: v.string(), actionId: v.string() }))
    .output(DescribeActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ActionsServiceIdActionIdExec: t.procedure
    .input(
      v.object({
        serviceId: v.string(),
        actionId: v.string(),
        action_specific_property1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
            ),
          ),
        ),
        action_specific_property2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An example action specific property. There may be 0, 1 or more action specific properties, each holding an action specific parameter value.',
            ),
          ),
        ),
        'osdb:body_data_encoding': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The media type of the data associated with osdb:body_data_raw or osdb:body_data_src_url. In the case of osdb:body_data_raw, this is the media type before base64 encoding.',
            ),
          ),
        ),
        'osdb:body_data_raw': v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input data for the action (e.g. CSV data). The data must be base64 encoded by the client. Alternatively, clients can use osdb:body_data_src_url to supply the input data via a web-accessible document.',
            ),
          ),
        ),
        'osdb:body_data_src_url': v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL of a resource containing input data for the action (e.g. CSV data). Clients can instead use osdb:body_data_raw to supply the input data directly.',
            ),
          ),
        ),
        'osdb:output_type': v.optional(
          v.pipe(
            v.picklist(['url_only', 'generate_rdf', 'display_rdf']),
            v.description(
              'An OSDB-specific parameter controlling the action output type. If omitted, the native action output is returned.',
            ),
          ),
        ),
        'osdb:response_format': v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Preferred response MIME type. This must be an output MIME type supported natively by the action or, if 'osdb:output_type' is set to 'generate_rdf', a Virtuoso Sponger output format. i.e. 'application/ld+json', 'text/turtle' or 'application/rdf+xml'.",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ActionsServiceIdActionIdHelp: t.procedure
    .input(v.object({ serviceId: v.string(), actionId: v.string() }))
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
      v.object({
        service_description_url: v.pipe(
          v.string(),
          v.description('The URL of the resource containing the service description to load.'),
        ),
        service_moniker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Service ID to be used to uniquely identify the service. (Optional: Required for anonymous services or to override the service name in the service description.)',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        api: v.pipe(v.string(), v.description('The path of the REST API method')),
        method: v.pipe(v.string(), v.description('The name of the REST API method')),
        response: v.pipe(v.string(), v.description('Confirmation message')),
        status: v.optional(v.literal('success'), 'success'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(DescribeServiceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServicesServiceId: t.procedure
    .input(v.object({ serviceId: v.string() }))
    .output(
      v.object({
        api: v.pipe(v.string(), v.description('The path of the REST API method')),
        method: v.pipe(v.string(), v.description('The name of the REST API method')),
        response: v.pipe(v.string(), v.description('Confirmation message')),
        status: v.optional(v.literal('success'), 'success'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
