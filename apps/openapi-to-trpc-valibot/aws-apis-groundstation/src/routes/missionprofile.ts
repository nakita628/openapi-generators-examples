import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        }),
      ),
    )
    .output(ListMissionProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMissionprofile: t.procedure
    .input(
      v.object({
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
            ),
          ),
        ),
        dataflowEdges: v.pipe(
          v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
          v.description(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        ),
        minimumViableContactDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
          v.description(
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a mission profile.'),
        ),
        streamsKmsKey: v.optional(
          v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
        ),
        streamsKmsRole: v.optional(
          v.pipe(v.string(), v.description('Role to use for encrypting streams with KMS key.')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to a mission profile.'),
          ),
        ),
        trackingConfigArn: v.pipe(
          v.string(),
          v.description('ARN of a tracking <code>Config</code>.'),
        ),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMissionprofileMissionProfileId: t.procedure
    .input(
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetMissionProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMissionprofileMissionProfileId: t.procedure
    .input(
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        dataflowEdges: v.optional(
          v.pipe(
            v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
            v.description(
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
            ),
          ),
        ),
        minimumViableContactDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
            v.description(
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Name of a mission profile.'),
          ),
        ),
        streamsKmsKey: v.optional(
          v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
        ),
        streamsKmsRole: v.optional(
          v.pipe(v.string(), v.description('Role to use for encrypting streams with KMS key.')),
        ),
        trackingConfigArn: v.optional(
          v.pipe(v.string(), v.description('ARN of a tracking <code>Config</code>.')),
        ),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMissionprofileMissionProfileId: t.procedure
    .input(
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(MissionProfileIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
