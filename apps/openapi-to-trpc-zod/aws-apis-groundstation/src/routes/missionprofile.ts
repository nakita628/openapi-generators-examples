import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataflowEdgeSchema,
  GetMissionProfileResponseSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  ListMissionProfilesResponseSchema,
  MissionProfileIdResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const missionprofileRouter = t.router({
  getMissionprofile: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(0).max(100).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
      }),
    )
    .output(ListMissionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMissionprofile: t.procedure
    .input(
      z.object({
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' }),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a mission profile.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' }),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMissionprofileMissionProfileId: t.procedure
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetMissionProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMissionprofileMissionProfileId: t.procedure
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          })
          .exactOptional(),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' })
          .exactOptional(),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' })
          .exactOptional(),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMissionprofileMissionProfileId: t.procedure
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
