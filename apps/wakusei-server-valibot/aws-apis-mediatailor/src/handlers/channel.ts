import { os } from '@orpc/server'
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

export const getChannelChannelName = os
  .route({
    method: 'GET',
    path: '/channel/{ChannelName}',
    description:
      'Describes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelChannelName = os
  .route({
    method: 'POST',
    path: '/channel/{ChannelName}',
    description:
      'Creates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelName = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}',
    description:
      'Updates a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelChannelName = os
  .route({
    method: 'DELETE',
    path: '/channel/{ChannelName}',
    description:
      'Deletes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelChannelNameProgramProgramName = os
  .route({
    method: 'GET',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description:
      'Describes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string(), ProgramName: v.string() }))
  .output(DescribeProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelChannelNameProgramProgramName = os
  .route({
    method: 'POST',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description:
      'Creates a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelNameProgramProgramName = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description: 'Updates a program within a channel.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelChannelNameProgramProgramName = os
  .route({
    method: 'DELETE',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description:
      'Deletes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string(), ProgramName: v.string() }))
  .output(DeleteProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelChannelNamePolicy = os
  .route({
    method: 'GET',
    path: '/channel/{ChannelName}/policy',
    description:
      "Returns the channel's IAM policy. IAM policies are used to control access to your channel.",
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(GetChannelPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelNamePolicy = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}/policy',
    description:
      'Creates an IAM policy for the channel. IAM policies are used to control access to your channel.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelChannelNamePolicy = os
  .route({
    method: 'DELETE',
    path: '/channel/{ChannelName}/policy',
    description: 'The channel policy to delete.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(DeleteChannelPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelChannelNameSchedule = os
  .route({
    method: 'GET',
    path: '/channel/{ChannelName}/schedule',
    description: "Retrieves information about your channel's schedule.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      ChannelName: v.string(),
      durationMinutes: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(GetChannelScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelNameStart = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}/start',
    description:
      'Starts a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(StartChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelNameStop = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}/stop',
    description:
      'Stops a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ ChannelName: v.string() }))
  .output(StopChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
