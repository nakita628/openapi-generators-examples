import { type } from 'arktype'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = type({
  'endTime?': type('string').describe('The observation end time.'),
  'startTime?': type('string').describe('The observation start time.'),
}).describe('Represents data observation period.')

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema =
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.infer

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = type({
  'activity?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'A struct of custom fields to explain the activity.',
  ),
  'activityType?': type('string').describe('The type of the activity.'),
  'fullResourceName?': type('string').describe(
    'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
  ),
  'observationPeriod?': GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.describe(
    'The data observation period to build the activity.',
  ),
})

export type GoogleCloudPolicyanalyzerV1beta1ActivitySchema =
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema.infer

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = type({
  'activities?': type(GoogleCloudPolicyanalyzerV1beta1ActivitySchema)
    .array()
    .describe('The set of activities that match the filter included in the request.'),
  'nextPageToken?': type('string').describe(
    'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
  ),
}).describe('Response to the `QueryActivity` method.')

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema =
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema.infer
