import { os } from '@orpc/server'
import * as v from 'valibot'
import { SkillCardSchema } from '../components'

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
    v.object({
      skill_id: v.string(),
      status: v.pipe(
        v.picklist(['invoked', 'processing', 'success', 'transient_failure', 'permanent_failure']),
        v.description(
          'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
        ),
        v.metadata({ examples: ['success'] }),
      ),
      metadata: v.pipe(
        v.partial(
          v.object({
            cards: v.pipe(
              v.array(SkillCardSchema),
              v.description('A list of Box Skill cards to apply to this file.'),
            ),
          }),
        ),
        v.description(
          'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
        ),
      ),
      file: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('file'),
              v.description('The value will always be `file`.'),
              v.metadata({ examples: ['file'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the file.'),
              v.metadata({ examples: ['3243244'] }),
            ),
          }),
        ),
        v.description('The file to assign the cards to.'),
      ),
      file_version: v.optional(
        v.pipe(
          v.partial(
            v.object({
              type: v.pipe(
                v.literal('file_version'),
                v.description('The value will always be `file_version`.'),
                v.metadata({ examples: ['file_version'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('The ID of the file version.'),
                v.metadata({ examples: ['731381601045'] }),
              ),
            }),
          ),
          v.description('The optional file version to assign the cards to.'),
        ),
      ),
      usage: v.optional(
        v.pipe(
          v.partial(
            v.object({
              unit: v.pipe(
                v.string(),
                v.description('The value will always be `file`.'),
                v.metadata({ examples: ['file'] }),
              ),
              value: v.pipe(
                v.number(),
                v.description('Number of resources affected.'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
          v.description(
            'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
