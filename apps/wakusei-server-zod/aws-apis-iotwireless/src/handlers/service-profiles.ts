import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddGwMetadataSchema,
  CreateServiceProfileResponseSchema,
  DeleteServiceProfileResponseSchema,
  DrMaxBoxSchema,
  DrMinBoxSchema,
  GetServiceProfileResponseSchema,
  ListServiceProfilesResponseSchema,
  PrAllowedSchema,
  RaAllowedSchema,
  TagSchema,
} from '../components'

export const getServiceProfiles = os
  .route({
    method: 'GET',
    path: '/service-profiles',
    description: 'Lists the service profiles registered to your AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().max(4096).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListServiceProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServiceProfiles = os
  .route({
    method: 'POST',
    path: '/service-profiles',
    description: 'Creates a new service profile.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z
        .string()
        .max(256)
        .meta({ description: 'The name of the new resource.' })
        .exactOptional(),
      LoRaWAN: z
        .object({
          AddGwMetadata: z
            .intersection(
              AddGwMetadataSchema,
              z.any().meta({ description: 'The AddGWMetaData value.' }),
            )
            .exactOptional(),
          DrMin: z
            .intersection(DrMinBoxSchema, z.any().meta({ description: 'The DrMin value.' }))
            .exactOptional(),
          DrMax: z
            .intersection(DrMaxBoxSchema, z.any().meta({ description: 'The DrMax value.' }))
            .exactOptional(),
          PrAllowed: z
            .intersection(
              PrAllowedSchema,
              z
                .any()
                .meta({
                  description:
                    'The PRAllowed value that describes whether passive roaming is allowed.',
                }),
            )
            .exactOptional(),
          RaAllowed: z
            .intersection(
              RaAllowedSchema,
              z
                .any()
                .meta({
                  description:
                    'The RAAllowed value that describes whether roaming activation is allowed.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'LoRaWANServiceProfile object.' })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceProfilesId = os
  .route({
    method: 'GET',
    path: '/service-profiles/{Id}',
    description: 'Gets information about a service profile.',
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(GetServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteServiceProfilesId = os
  .route({
    method: 'DELETE',
    path: '/service-profiles/{Id}',
    description: 'Deletes a service profile.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ Id: z.string().max(256) }))
  .output(DeleteServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
