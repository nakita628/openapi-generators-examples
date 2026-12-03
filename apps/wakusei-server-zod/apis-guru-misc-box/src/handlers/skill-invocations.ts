import { os } from '@orpc/server'
import * as z from 'zod'
import {
  KeywordSkillCardSchema,
  SkillCardSchema,
  StatusSkillCardSchema,
  TimelineSkillCardSchema,
  TranscriptSkillCardSchema,
} from '../components'

export const putSkillInvocationsSkillId = os
  .route({
    method: 'PUT',
    path: '/skill_invocations/{skill_id}',
    tags: ['Skills'],
    summary: 'Update all Box Skill cards on file',
    description:
      'An alternative method that can be used to overwrite and update all Box Skill\nmetadata cards on a file.',
    successDescription: 'Returns an empty response when the card has been successfully updated.',
  })
  .input(
    z.object({
      skill_id: z.string(),
      file: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the file', examples: ['3243244'] })
            .exactOptional(),
          type: z
            .literal('file')
            .meta({ description: '`file`', examples: ['file'] })
            .exactOptional(),
        })
        .meta({ description: 'The file to assign the cards to.' }),
      file_version: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the file version', examples: ['731381601045'] })
            .exactOptional(),
          type: z
            .literal('file_version')
            .meta({ description: '`file_version`', examples: ['file_version'] })
            .exactOptional(),
        })
        .meta({ description: 'The optional file version to assign the cards to.' })
        .exactOptional(),
      metadata: z
        .object({
          cards: z
            .array(
              z.xor([
                SkillCardSchema,
                KeywordSkillCardSchema,
                TimelineSkillCardSchema,
                TranscriptSkillCardSchema,
                StatusSkillCardSchema,
              ]),
            )
            .meta({ description: 'A list of Box Skill cards to apply to this file.' })
            .exactOptional(),
        })
        .meta({
          description:
            'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
        }),
      status: z
        .enum(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure'])
        .meta({
          description:
            'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
          examples: ['success'],
        }),
      usage: z
        .object({
          unit: z
            .string()
            .meta({ description: '`file`', examples: ['file'] })
            .exactOptional(),
          value: z
            .number()
            .meta({ description: '`1`', examples: [1] })
            .exactOptional(),
        })
        .meta({
          description:
            'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
