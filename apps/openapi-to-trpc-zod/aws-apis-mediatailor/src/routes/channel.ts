import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AdBreakSchema,
  ClipRangeSchema,
  CreateChannelResponseSchema,
  CreateProgramResponseSchema,
  DeleteChannelPolicyResponseSchema,
  DeleteChannelResponseSchema,
  DeleteProgramResponseSchema,
  DescribeChannelResponseSchema,
  DescribeProgramResponseSchema,
  GetChannelPolicyResponseSchema,
  GetChannelScheduleResponseSchema,
  PutChannelPolicyResponseSchema,
  RequestOutputItemSchema,
  StartChannelResponseSchema,
  StopChannelResponseSchema,
  StringSchema,
  TransitionSchema,
  UpdateChannelResponseSchema,
  UpdateProgramResponseSchema,
  UpdateProgramTransitionSchema,
} from '../components'

const t = initTRPC.create()

export const channelRouter = t.router({
  getChannelChannelName: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelName: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelName: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        FillerSlate: z
          .object({
            SourceLocationName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the source location where the slate VOD source is stored.',
                  }),
              )
              .exactOptional(),
            VodSourceName: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Slate VOD source configuration.' })
          .exactOptional(),
        Outputs: z
          .array(RequestOutputItemSchema)
          .meta({
            description: 'An object that represents an object in the CreateChannel request.',
          }),
        PlaybackMode: z
          .enum(['LOOP', 'LINEAR'])
          .meta({
            description:
              '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
          })
          .exactOptional(),
        Tier: z
          .enum(['BASIC', 'STANDARD'])
          .meta({ description: 'The tier of the channel.' })
          .exactOptional(),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelName: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameProgramProgramName: t.procedure
    .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
    .output(DescribeProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameProgramProgramName: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        ProgramName: z.string(),
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                UpdateProgramTransitionSchema,
                z.any().meta({ description: 'Program transition configuration.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Schedule configuration parameters.' }),
      }),
    )
    .output(UpdateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelNameProgramProgramName: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        ProgramName: z.string(),
        AdBreaks: z
          .array(AdBreakSchema)
          .meta({ description: 'The ad break configuration settings.' })
          .exactOptional(),
        LiveSourceName: z
          .string()
          .meta({ description: 'The name of the LiveSource for this Program.' })
          .exactOptional(),
        ScheduleConfiguration: z
          .object({
            ClipRange: z
              .intersection(
                ClipRangeSchema,
                z.any().meta({ description: 'Program clip range configuration.' }),
              )
              .exactOptional(),
            Transition: z
              .intersection(
                TransitionSchema,
                z.any().meta({ description: 'Program transition configurations.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          }),
        SourceLocationName: z.string().meta({ description: 'The name of the source location.' }),
        VodSourceName: z
          .string()
          .meta({ description: "The name that's used to refer to a VOD source." })
          .exactOptional(),
      }),
    )
    .output(CreateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNameProgramProgramName: t.procedure
    .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
    .output(DeleteProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNamePolicy: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(GetChannelPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNamePolicy: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        Policy: z
          .string()
          .meta({
            description: 'Adds an IAM role that determines the permissions of your channel.',
          }),
      }),
    )
    .output(PutChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNamePolicy: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(DeleteChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameSchedule: t.procedure
    .input(
      z.object({
        ChannelName: z.string(),
        durationMinutes: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(GetChannelScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStart: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStop: t.procedure
    .input(z.object({ ChannelName: z.string() }))
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
