import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiEndpointsSchema, ApiVersionSchema, ApiVersionsSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure
    .output(
      z.object({
        action: z.literal('apiGeneralInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          availableVersions: z.array(ApiVersionsSchema),
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpoints: z.array(ApiEndpointsSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoDetailsEndpointName: t.procedure
    .input(z.object({ endpointName: z.string().meta({ examples: ['listAcceptedNodes'] }) }))
    .output(
      z.object({
        action: z.literal('apiInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpointName: z
            .string()
            .meta({
              description: 'The endpoint name as key and the endpoint description as value',
            }),
          endpoints: z.array(
            z
              .object({
                httpVerb: z.any().exactOptional(),
                version: ApiVersionSchema.exactOptional(),
              })
              .meta({
                description: 'Supported path and version for that endpoint',
                examples: [
                  '{\n  "listAcceptedNodes": "List all accepted nodes with configurable details level",\n  "GET": "[8,9,10,11,12,13] /nodes"\n}',
                ],
              }),
          ),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInfoSectionId: t.procedure
    .input(z.object({ sectionId: z.string().meta({ examples: ['nodes'] }) }))
    .output(
      z.object({
        action: z.literal('apiSubInformations').meta({ description: 'The id of the action' }),
        data: z.object({
          availableVersions: z.array(ApiVersionsSchema),
          documentation: z.string().meta({ description: 'Link to Rudder API description' }),
          endpoints: z.array(ApiEndpointsSchema),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
