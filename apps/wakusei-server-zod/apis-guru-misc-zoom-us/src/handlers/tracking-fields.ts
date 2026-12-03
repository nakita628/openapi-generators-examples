import { os } from '@orpc/server'
import * as z from 'zod'

export const getTrackingFields = os
  .route({
    method: 'GET',
    path: '/tracking_fields',
    tags: ['TrackingField'],
    summary: 'List tracking fields',
    description:
      '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to list all the tracking fields on your Zoom account.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of Tracking Fields returned.',
  })
  .output(
    z
      .object({
        total_records: z
          .int()
          .meta({ description: 'The number of all records available across pages' })
          .exactOptional(),
        tracking_fields: z
          .array(
            z.intersection(
              z.object({
                id: z.string().meta({ description: 'ID of Tracking Field' }).exactOptional(),
              }),
              z
                .object({
                  field: z
                    .string()
                    .meta({ description: 'Label/ Name for the tracking field.' })
                    .exactOptional(),
                  recommended_values: z
                    .array(z.string())
                    .meta({ description: 'Array of recommended values' })
                    .exactOptional(),
                  required: z
                    .boolean()
                    .meta({ description: 'Tracking Field Required' })
                    .exactOptional(),
                  visible: z
                    .boolean()
                    .meta({ description: 'Tracking Field Visible' })
                    .exactOptional(),
                })
                .meta({ description: 'Tracking Field' }),
            ),
          )
          .meta({ description: 'Array of Tracking Fields' })
          .exactOptional(),
      })
      .meta({ description: 'Tracking Field List' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingFields = os
  .route({
    method: 'POST',
    path: '/tracking_fields',
    tags: ['TrackingField'],
    summary: 'Create a tracking field',
    description:
      '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to create a new tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nTracking Field created',
  })
  .input(
    z
      .object({
        field: z
          .string()
          .meta({ description: 'Label/ Name for the tracking field.' })
          .exactOptional(),
        recommended_values: z
          .array(z.string())
          .meta({ description: 'Array of recommended values' })
          .exactOptional(),
        required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
        visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
      })
      .meta({ description: 'Tracking Field' }),
  )
  .output(
    z.intersection(
      z.object({ id: z.string().meta({ description: 'Tracking Field ID' }).exactOptional() }),
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .array(z.string())
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingFieldsFieldId = os
  .route({
    method: 'GET',
    path: '/tracking_fields/{fieldId}',
    tags: ['TrackingField'],
    summary: 'Get a tracking field',
    description:
      '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br><br> When scheduling a meeting, the tracking field will be included in the meeting options.<br>Use this API to get information on a tracking field.<br><br>\n**Scopes:** `trackingfield:read:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan\n',
    successDescription: '**HTTP Status Code:** `200`<br>\nTracking Field object returned',
  })
  .input(z.object({ fieldId: z.string() }))
  .output(
    z.intersection(
      z.object({ id: z.string().meta({ description: 'Tracking Field ID' }).exactOptional() }),
      z
        .object({
          field: z
            .string()
            .meta({ description: 'Label/ Name for the tracking field.' })
            .exactOptional(),
          recommended_values: z
            .array(z.string())
            .meta({ description: 'Array of recommended values' })
            .exactOptional(),
          required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
          visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
        })
        .meta({ description: 'Tracking Field' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrackingFieldsFieldId = os
  .route({
    method: 'DELETE',
    path: '/tracking_fields/{fieldId}',
    tags: ['TrackingField'],
    summary: 'Delete a tracking field',
    description:
      '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to delete a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nTracking Field deleted',
  })
  .input(z.object({ fieldId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingFieldsFieldId = os
  .route({
    method: 'PATCH',
    path: '/tracking_fields/{fieldId}',
    tags: ['TrackingField'],
    summary: 'Update a tracking field',
    description:
      '[Tracking fields](https://support.zoom.us/hc/en-us/articles/115000293426-Scheduling-Tracking-Fields) allow you to analyze usage by various fields within an organization.<br> Use this API to update a tracking field.<br><br>\n**Scope:** `trackingfield:write:admin`<br>\n \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`<br>\n**Prerequisites:**\n* Business, Education, API or higher plan',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nTracking Field updated',
  })
  .input(
    z.object({
      fieldId: z.string(),
      field: z
        .string()
        .meta({ description: 'Label/ Name for the tracking field.' })
        .exactOptional(),
      recommended_values: z
        .array(z.string())
        .meta({ description: 'Array of recommended values' })
        .exactOptional(),
      required: z.boolean().meta({ description: 'Tracking Field Required' }).exactOptional(),
      visible: z.boolean().meta({ description: 'Tracking Field Visible' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
