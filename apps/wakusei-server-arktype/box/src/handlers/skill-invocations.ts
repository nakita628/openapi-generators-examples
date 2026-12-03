import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      skill_id: type('string'),
      status: type(
        "'invoked' | 'processing' | 'success' | 'transient_failure' | 'permanent_failure'",
      ).describe(
        'Defines the status of this invocation. Set this to `success` when setting Skill cards.',
      ),
      metadata: type({
        'cards?': type(SkillCardSchema)
          .array()
          .describe('A list of Box Skill cards to apply to this file.'),
      }).describe(
        'The metadata to set for this skill. This is a list of\nBox Skills cards. These cards will overwrite any existing Box\nskill cards on the file.',
      ),
      file: type({
        'type?': type("'file'").describe('The value will always be `file`.'),
        'id?': type('string').describe('The ID of the file.'),
      }).describe('The file to assign the cards to.'),
      'file_version?': type({
        'type?': type("'file_version'").describe('The value will always be `file_version`.'),
        'id?': type('string').describe('The ID of the file version.'),
      }).describe('The optional file version to assign the cards to.'),
      'usage?': type({
        'unit?': type('string').describe('The value will always be `file`.'),
        'value?': type('number').describe('Number of resources affected.'),
      }).describe(
        'A descriptor that defines what items are affected by this call.\n\nSet this to the default values when setting a card to a `success`\nstate, and leave it out in most other situations.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
