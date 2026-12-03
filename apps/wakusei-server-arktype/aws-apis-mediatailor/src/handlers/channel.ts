import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ ChannelName: type('string') }))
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
    type({
      ChannelName: type('string'),
      'FillerSlate?': type({
        'SourceLocationName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the source location where the slate VOD source is stored.',
          ),
        ),
        'VodSourceName?': type(StringSchema).and(
          type('unknown').describe(
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          ),
        ),
      }).describe('Slate VOD source configuration.'),
      Outputs: type(RequestOutputItemSchema)
        .array()
        .describe('An object that represents an object in the CreateChannel request.'),
      PlaybackMode: type("'LOOP' | 'LINEAR'").describe(
        '<p>The type of playback mode to use for this channel.</p> <p> <code>LINEAR</code> - The programs in the schedule play once back-to-back in the schedule.</p> <p> <code>LOOP</code> - The programs in the schedule play back-to-back in an endless loop. When the last program in the schedule stops playing, playback loops back to the first program in the schedule.</p>',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'The tags to assign to the channel. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/tagging.html">Tagging AWS Elemental MediaTailor Resources</a>.',
      ),
      'Tier?': type("'BASIC' | 'STANDARD'").describe('The tier of the channel.'),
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
    type({
      ChannelName: type('string'),
      'FillerSlate?': type({
        'SourceLocationName?': type(StringSchema).and(
          type('unknown').describe(
            'The name of the source location where the slate VOD source is stored.',
          ),
        ),
        'VodSourceName?': type(StringSchema).and(
          type('unknown').describe(
            'The slate VOD source name. The VOD source must already exist in a source location before it can be used for slate.',
          ),
        ),
      }).describe('Slate VOD source configuration.'),
      Outputs: type(RequestOutputItemSchema)
        .array()
        .describe('An object that represents an object in the CreateChannel request.'),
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
  .input(type({ ChannelName: type('string') }))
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
  .input(type({ ChannelName: type('string'), ProgramName: type('string') }))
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
    type({
      ChannelName: type('string'),
      ProgramName: type('string'),
      'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
      'LiveSourceName?': type('string').describe('The name of the LiveSource for this Program.'),
      ScheduleConfiguration: type({
        'ClipRange?': type(ClipRangeSchema).and(
          type('unknown').describe('Program clip range configuration.'),
        ),
        'Transition?': type(TransitionSchema).and(
          type('unknown').describe('Program transition configurations.'),
        ),
      }).describe(
        'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
      ),
      SourceLocationName: type('string').describe('The name of the source location.'),
      'VodSourceName?': type('string').describe("The name that's used to refer to a VOD source."),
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
    type({
      ChannelName: type('string'),
      ProgramName: type('string'),
      'AdBreaks?': type(AdBreakSchema).array().describe('The ad break configuration settings.'),
      ScheduleConfiguration: type({
        'ClipRange?': type(ClipRangeSchema).and(
          type('unknown').describe('Program clip range configuration.'),
        ),
        'Transition?': type(UpdateProgramTransitionSchema).and(
          type('unknown').describe('Program transition configuration.'),
        ),
      }).describe('Schedule configuration parameters.'),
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
  .input(type({ ChannelName: type('string'), ProgramName: type('string') }))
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
  .input(type({ ChannelName: type('string') }))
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
    type({
      ChannelName: type('string'),
      Policy: type('string').describe(
        'Adds an IAM role that determines the permissions of your channel.',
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
  .input(type({ ChannelName: type('string') }))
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
    type({
      ChannelName: type('string'),
      'durationMinutes?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
  .input(type({ ChannelName: type('string') }))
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
  .input(type({ ChannelName: type('string') }))
  .output(StopChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
