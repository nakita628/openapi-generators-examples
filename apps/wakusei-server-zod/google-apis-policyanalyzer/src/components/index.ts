import * as z from 'zod'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = z
  .object({
    endTime: z.string().meta({ description: 'The observation end time.' }).exactOptional(),
    startTime: z.string().meta({ description: 'The observation start time.' }).exactOptional(),
  })
  .meta({ description: 'Represents data observation period.' })

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = z.object({
  activity: z
    .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
    .meta({ description: 'A struct of custom fields to explain the activity.' })
    .exactOptional(),
  activityType: z.string().meta({ description: 'The type of the activity.' }).exactOptional(),
  fullResourceName: z
    .string()
    .meta({
      description:
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
    })
    .exactOptional(),
  observationPeriod: GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.meta({
    description: 'The data observation period to build the activity.',
  }).exactOptional(),
})

export type GoogleCloudPolicyanalyzerV1beta1ActivitySchema = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = z
  .object({
    activities: z
      .array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema)
      .meta({ description: 'The set of activities that match the filter included in the request.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to the `QueryActivity` method.' })

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = z.infer<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>
