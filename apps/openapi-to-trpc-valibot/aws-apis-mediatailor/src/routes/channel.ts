import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ ChannelName: v.string() }))
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelName: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelName: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        FillerSlate: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceLocationName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the source location where the slate VOD source is stored.',
                    ),
                  ),
                ]),
                VodSourceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Slate VOD source configuration.'),
          ),
        ),
        Outputs: v.pipe(
          v.array(RequestOutputItemSchema),
          v.description('An object that represents an object in the CreateChannel request.'),
        ),
        PlaybackMode: v.pipe(
          v.picklist(['LOOP', 'LINEAR']),
          v.description(
            '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
            ),
          ),
        ),
        Tier: v.optional(
          v.pipe(v.picklist(['BASIC', 'STANDARD']), v.description('The tier of the channel.')),
        ),
      }),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelName: t.procedure
    .input(v.object({ ChannelName: v.string() }))
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameProgramProgramName: t.procedure
    .input(v.object({ ChannelName: v.string(), ProgramName: v.string() }))
    .output(DescribeProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameProgramProgramName: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        ProgramName: v.string(),
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                UpdateProgramTransitionSchema,
                v.pipe(v.any(), v.description('Program transition configuration.')),
              ]),
            }),
          ),
          v.description('Schedule configuration parameters.'),
        ),
      }),
    )
    .output(UpdateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelChannelNameProgramProgramName: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        ProgramName: v.string(),
        AdBreaks: v.optional(
          v.pipe(v.array(AdBreakSchema), v.description('The ad break configuration settings.')),
        ),
        LiveSourceName: v.optional(
          v.pipe(v.string(), v.description('The name of the LiveSource for this Program.')),
        ),
        ScheduleConfiguration: v.pipe(
          v.partial(
            v.object({
              ClipRange: v.intersect([
                ClipRangeSchema,
                v.pipe(v.any(), v.description('Program clip range configuration.')),
              ]),
              Transition: v.intersect([
                TransitionSchema,
                v.pipe(v.any(), v.description('Program transition configurations.')),
              ]),
            }),
          ),
          v.description(
            'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
          ),
        ),
        SourceLocationName: v.pipe(v.string(), v.description('The name of the source location.')),
        VodSourceName: v.optional(
          v.pipe(v.string(), v.description("The name that's used to refer to a VOD source.")),
        ),
      }),
    )
    .output(CreateProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNameProgramProgramName: t.procedure
    .input(v.object({ ChannelName: v.string(), ProgramName: v.string() }))
    .output(DeleteProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNamePolicy: t.procedure
    .input(v.object({ ChannelName: v.string() }))
    .output(GetChannelPolicyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNamePolicy: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        Policy: v.pipe(
          v.string(),
          v.description('Adds an IAM role that determines the permissions of your channel.'),
        ),
      }),
    )
    .output(PutChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelChannelNamePolicy: t.procedure
    .input(v.object({ ChannelName: v.string() }))
    .output(DeleteChannelPolicyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelChannelNameSchedule: t.procedure
    .input(
      v.object({
        ChannelName: v.string(),
        durationMinutes: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(GetChannelScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStart: t.procedure
    .input(v.object({ ChannelName: v.string() }))
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelChannelNameStop: t.procedure
    .input(v.object({ ChannelName: v.string() }))
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
