import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.partial(
        v.object({
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of all records available across pages'),
          ),
          tracking_fields: v.pipe(
            v.array(
              v.intersect([
                v.partial(
                  v.object({ id: v.pipe(v.string(), v.description('ID of Tracking Field')) }),
                ),
                v.pipe(
                  v.partial(
                    v.object({
                      field: v.pipe(
                        v.string(),
                        v.description('Label/ Name for the tracking field.'),
                      ),
                      recommended_values: v.pipe(
                        v.array(v.string()),
                        v.description('Array of recommended values'),
                      ),
                      required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
                      visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
                    }),
                  ),
                  v.description('Tracking Field'),
                ),
              ]),
            ),
            v.description('Array of Tracking Fields'),
          ),
        }),
      ),
      v.description('Tracking Field List'),
    ),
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
    v.pipe(
      v.partial(
        v.object({
          field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
          recommended_values: v.pipe(
            v.array(v.string()),
            v.description('Array of recommended values'),
          ),
          required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
          visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
        }),
      ),
      v.description('Tracking Field'),
    ),
  )
  .output(
    v.intersect([
      v.partial(v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) })),
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ]),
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
  .input(v.object({ fieldId: v.string() }))
  .output(
    v.intersect([
      v.partial(v.object({ id: v.pipe(v.string(), v.description('Tracking Field ID')) })),
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Label/ Name for the tracking field.')),
            recommended_values: v.pipe(
              v.array(v.string()),
              v.description('Array of recommended values'),
            ),
            required: v.pipe(v.boolean(), v.description('Tracking Field Required')),
            visible: v.pipe(v.boolean(), v.description('Tracking Field Visible')),
          }),
        ),
        v.description('Tracking Field'),
      ),
    ]),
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
  .input(v.object({ fieldId: v.string() }))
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
    v.object({
      fieldId: v.string(),
      field: v.optional(v.pipe(v.string(), v.description('Label/ Name for the tracking field.'))),
      recommended_values: v.optional(
        v.pipe(v.array(v.string()), v.description('Array of recommended values')),
      ),
      required: v.optional(v.pipe(v.boolean(), v.description('Tracking Field Required'))),
      visible: v.optional(v.pipe(v.boolean(), v.description('Tracking Field Visible'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
