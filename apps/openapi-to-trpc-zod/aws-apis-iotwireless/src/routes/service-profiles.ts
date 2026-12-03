import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const serviceProfilesRouter = t.router({
  getServiceProfiles: t.procedure
    .input(
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListServiceProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceProfiles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceProfilesId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetServiceProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceProfilesId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteServiceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
