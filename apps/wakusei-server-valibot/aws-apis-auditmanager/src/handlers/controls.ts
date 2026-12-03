import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ControlMappingSourceSchema,
  CreateControlMappingSourceSchema,
  CreateControlResponseSchema,
  DeleteControlResponseSchema,
  GetControlResponseSchema,
  TagValueSchema,
  UpdateControlResponseSchema,
} from '../components'

export const postControls = os
  .route({
    method: 'POST',
    path: '/controls',
    description: ' Creates a new custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description(' The name of the control. '),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(' The description of the control. '),
        ),
      ),
      testingInformation: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(' The steps to follow to determine if the control is satisfied. '),
        ),
      ),
      actionPlanTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
          v.description(' The title of the action plan for remediating the control. '),
        ),
      ),
      actionPlanInstructions: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
        ),
      ),
      controlMappingSources: v.pipe(
        v.pipe(v.array(CreateControlMappingSourceSchema), v.minLength(1)),
        v.description(' The data mapping sources for the control. '),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(' The tags that are associated with the control. '),
        ),
      ),
    }),
  )
  .output(CreateControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getControlsControlId = os
  .route({
    method: 'GET',
    path: '/controls/{controlId}',
    description: ' Returns a control from Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      controlId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
    }),
  )
  .output(GetControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putControlsControlId = os
  .route({
    method: 'PUT',
    path: '/controls/{controlId}',
    description: ' Updates a custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      controlId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[^\\]*$/), v.minCodePoints(1), v.maxCodePoints(300)),
        v.description(' The name of the updated control. '),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(' The optional description of the control. '),
        ),
      ),
      testingInformation: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(' The steps that you should follow to determine if the control is met. '),
        ),
      ),
      actionPlanTitle: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(300)),
          v.description(' The title of the action plan for remediating the control. '),
        ),
      ),
      actionPlanInstructions: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[\w\W\s\S]*$/), v.maxCodePoints(1000)),
          v.description(" The recommended actions to carry out if the control isn't fulfilled. "),
        ),
      ),
      controlMappingSources: v.pipe(
        v.pipe(v.array(ControlMappingSourceSchema), v.minLength(1)),
        v.description(' The data mapping sources for the control. '),
      ),
    }),
  )
  .output(UpdateControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteControlsControlId = os
  .route({
    method: 'DELETE',
    path: '/controls/{controlId}',
    description: ' Deletes a custom control in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      controlId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
    }),
  )
  .output(DeleteControlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
