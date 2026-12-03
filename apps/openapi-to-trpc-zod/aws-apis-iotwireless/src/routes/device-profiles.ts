import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClassBTimeoutSchema,
  ClassCTimeoutSchema,
  CreateDeviceProfileResponseSchema,
  DeleteDeviceProfileResponseSchema,
  FactoryPresetFreqsListSchema,
  GetDeviceProfileResponseSchema,
  ListDeviceProfilesResponseSchema,
  MacVersionSchema,
  MaxDutyCycleSchema,
  MaxEirpSchema,
  PingSlotDrSchema,
  PingSlotFreqSchema,
  PingSlotPeriodSchema,
  RegParamsRevisionSchema,
  RfRegionSchema,
  RxDataRate2Schema,
  RxDelay1Schema,
  RxDrOffset1Schema,
  RxFreq2Schema,
  Supports32BitFCntSchema,
  SupportsClassBSchema,
  SupportsClassCSchema,
  SupportsJoinSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const deviceProfilesRouter = t.router({
  getDeviceProfiles: t.procedure
    .input(
      z.object({
        nextToken: z.string().max(4096).exactOptional(),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        deviceProfileType: z.enum(['Sidewalk', 'LoRaWAN']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListDeviceProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceProfiles: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .max(256)
          .meta({ description: 'The name of the new resource.' })
          .exactOptional(),
        LoRaWAN: z
          .object({
            SupportsClassB: z
              .intersection(
                SupportsClassBSchema,
                z.any().meta({ description: 'The SupportsClassB value.' }),
              )
              .exactOptional(),
            ClassBTimeout: z
              .intersection(
                ClassBTimeoutSchema,
                z.any().meta({ description: 'The ClassBTimeout value.' }),
              )
              .exactOptional(),
            PingSlotPeriod: z
              .intersection(
                PingSlotPeriodSchema,
                z.any().meta({ description: 'The PingSlotPeriod value.' }),
              )
              .exactOptional(),
            PingSlotDr: z
              .intersection(
                PingSlotDrSchema,
                z.any().meta({ description: 'The PingSlotDR value.' }),
              )
              .exactOptional(),
            PingSlotFreq: z
              .intersection(
                PingSlotFreqSchema,
                z.any().meta({ description: 'The PingSlotFreq value.' }),
              )
              .exactOptional(),
            SupportsClassC: z
              .intersection(
                SupportsClassCSchema,
                z.any().meta({ description: 'The SupportsClassC value.' }),
              )
              .exactOptional(),
            ClassCTimeout: z
              .intersection(
                ClassCTimeoutSchema,
                z.any().meta({ description: 'The ClassCTimeout value.' }),
              )
              .exactOptional(),
            MacVersion: z
              .intersection(
                MacVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
                  }),
              )
              .exactOptional(),
            RegParamsRevision: z
              .intersection(
                RegParamsRevisionSchema,
                z.any().meta({ description: 'The version of regional parameters.' }),
              )
              .exactOptional(),
            RxDelay1: z
              .intersection(RxDelay1Schema, z.any().meta({ description: 'The RXDelay1 value.' }))
              .exactOptional(),
            RxDrOffset1: z
              .intersection(
                RxDrOffset1Schema,
                z.any().meta({ description: 'The RXDROffset1 value.' }),
              )
              .exactOptional(),
            RxDataRate2: z
              .intersection(
                RxDataRate2Schema,
                z.any().meta({ description: 'The RXDataRate2 value.' }),
              )
              .exactOptional(),
            RxFreq2: z
              .intersection(RxFreq2Schema, z.any().meta({ description: 'The RXFreq2 value.' }))
              .exactOptional(),
            FactoryPresetFreqsList: z
              .intersection(
                FactoryPresetFreqsListSchema,
                z
                  .any()
                  .meta({
                    description: 'The list of values that make up the FactoryPresetFreqs value.',
                  }),
              )
              .exactOptional(),
            MaxEirp: z
              .intersection(MaxEirpSchema, z.any().meta({ description: 'The MaxEIRP value.' }))
              .exactOptional(),
            MaxDutyCycle: z
              .intersection(
                MaxDutyCycleSchema,
                z.any().meta({ description: 'The MaxDutyCycle value.' }),
              )
              .exactOptional(),
            RfRegion: z
              .intersection(
                RfRegionSchema,
                z.any().meta({ description: 'The frequency band (RFRegion) value.' }),
              )
              .exactOptional(),
            SupportsJoin: z
              .intersection(
                SupportsJoinSchema,
                z.any().meta({ description: 'The SupportsJoin value.' }),
              )
              .exactOptional(),
            Supports32BitFCnt: z
              .intersection(
                Supports32BitFCntSchema,
                z.any().meta({ description: 'The Supports32BitFCnt value.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'LoRaWANDeviceProfile object.' })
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
        Sidewalk: z
          .object({})
          .meta({ description: 'Sidewalk object for creating a device profile.' })
          .exactOptional(),
      }),
    )
    .output(CreateDeviceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceProfilesId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(GetDeviceProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceProfilesId: t.procedure
    .input(z.object({ Id: z.string().max(256) }))
    .output(DeleteDeviceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
