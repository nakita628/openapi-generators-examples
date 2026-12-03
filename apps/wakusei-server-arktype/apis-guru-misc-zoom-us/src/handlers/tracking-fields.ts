import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'total_records?': type('number.integer').describe(
        'The number of all records available across pages',
      ),
      'tracking_fields?': type(
        type(type({ 'id?': type('string').describe('ID of Tracking Field') })).and(
          type({
            'field?': type('string').describe('Label/ Name for the tracking field.'),
            'recommended_values?': type('string[]').describe('Array of recommended values'),
            'required?': type('boolean').describe('Tracking Field Required'),
            'visible?': type('boolean').describe('Tracking Field Visible'),
          }).describe('Tracking Field'),
        ),
      )
        .array()
        .describe('Array of Tracking Fields'),
    }).describe('Tracking Field List'),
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
    type({
      'field?': type('string').describe('Label/ Name for the tracking field.'),
      'recommended_values?': type('string[]').describe('Array of recommended values'),
      'required?': type('boolean').describe('Tracking Field Required'),
      'visible?': type('boolean').describe('Tracking Field Visible'),
    }).describe('Tracking Field'),
  )
  .output(
    type(type({ 'id?': type('string').describe('Tracking Field ID') })).and(
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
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
  .input(type({ fieldId: type('string') }))
  .output(
    type(type({ 'id?': type('string').describe('Tracking Field ID') })).and(
      type({
        'field?': type('string').describe('Label/ Name for the tracking field.'),
        'recommended_values?': type('string[]').describe('Array of recommended values'),
        'required?': type('boolean').describe('Tracking Field Required'),
        'visible?': type('boolean').describe('Tracking Field Visible'),
      }).describe('Tracking Field'),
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
  .input(type({ fieldId: type('string') }))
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
    type({
      fieldId: type('string'),
      'field?': type('string').describe('Label/ Name for the tracking field.'),
      'recommended_values?': type('string[]').describe('Array of recommended values'),
      'required?': type('boolean').describe('Tracking Field Required'),
      'visible?': type('boolean').describe('Tracking Field Visible'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
