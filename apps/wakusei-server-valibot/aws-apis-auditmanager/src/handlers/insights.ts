import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
} from '../components'

export const getInsights = os
  .route({
    method: 'GET',
    path: '/insights',
    description: 'Gets the latest analytics data for all your current active assessments. ',
    successDescription: 'Success',
  })
  .output(GetInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsightsAssessmentsAssessmentId = os
  .route({
    method: 'GET',
    path: '/insights/assessments/{assessmentId}',
    description: 'Gets the latest analytics data for a specific active assessment. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      assessmentId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
    }),
  )
  .output(GetInsightsByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsightsControlsByAssessmentControlDomainIdAssessmentId = os
  .route({
    method: 'GET',
    path: '/insights/controls-by-assessment#controlDomainId&assessmentId',
    description:
      '<p>Lists the latest analytics data for controls within a specific control domain and a specific active assessment.</p> <note> <p>Control insights are listed only if the control belongs to the control domain and assessment that was specified. Moreover, the control must have collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsByAssessment</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      controlDomainId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      assessmentId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListAssessmentControlInsightsByControlDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsightsControlDomains = os
  .route({
    method: 'GET',
    path: '/insights/control-domains',
    description:
      '<p>Lists the latest analytics data for control domains across all of your active assessments. </p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that control domain.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListControlDomainInsightsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsightsControlDomainsByAssessmentAssessmentId = os
  .route({
    method: 'GET',
    path: '/insights/control-domains-by-assessment#assessmentId',
    description:
      '<p>Lists analytics data for control domains within a specified active assessment.</p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that domain.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      assessmentId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListControlDomainInsightsByAssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInsightsControlsControlDomainId = os
  .route({
    method: 'GET',
    path: '/insights/controls#controlDomainId',
    description:
      '<p>Lists the latest analytics data for controls within a specific control domain across all active assessments.</p> <note> <p>Control insights are listed only if the control belongs to the control domain that was specified and the control collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsMetadata</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      controlDomainId: v.pipe(
        v.string(),
        v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListControlInsightsByControlDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
