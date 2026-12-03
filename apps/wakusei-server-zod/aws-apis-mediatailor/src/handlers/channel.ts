import { os } from '@orpc/server'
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

export const getChannelChannelName = os
  .route({
    method: 'GET',
    path: '/channel/{ChannelName}',
    description:
      'Describes a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ ChannelName: z.string() }))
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
        .meta({ description: 'An object that represents an object in the CreateChannel request.' }),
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
        .meta({ description: 'An object that represents an object in the CreateChannel request.' }),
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
  .input(z.object({ ChannelName: z.string() }))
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
  .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChannelChannelNameProgramProgramName = os
  .route({
    method: 'PUT',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description: 'Updates a program within a channel.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelChannelNameProgramProgramName = os
  .route({
    method: 'DELETE',
    path: '/channel/{ChannelName}/program/{ProgramName}',
    description:
      'Deletes a program within a channel. For information about programs, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-programs.html">Working with programs</a> in the <i>MediaTailor User Guide</i>.',
    successDescription: 'Success',
  })
  .input(z.object({ ChannelName: z.string(), ProgramName: z.string() }))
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
  .input(z.object({ ChannelName: z.string() }))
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
    z.object({
      ChannelName: z.string(),
      Policy: z
        .string()
        .meta({ description: 'Adds an IAM role that determines the permissions of your channel.' }),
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
  .input(z.object({ ChannelName: z.string() }))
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
    z.object({
      ChannelName: z.string(),
      durationMinutes: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
  .input(z.object({ ChannelName: z.string() }))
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
  .input(z.object({ ChannelName: z.string() }))
  .output(StopChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
