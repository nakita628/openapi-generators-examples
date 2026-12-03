import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
  TypesDurationSchema,
} from '../components'

export const getHealthReport = os
  .route({
    method: 'GET',
    path: '/_health_report',
    tags: ['health_report'],
    summary: 'Get the cluster health',
    description:
      'Get a report with the health status of an Elasticsearch cluster.\nThe report contains a list of indicators that compose Elasticsearch functionality.\n\nEach indicator has a health status of: green, unknown, yellow or red.\nThe indicator will provide an explanation and metadata describing the reason for its current health status.\n\nThe cluster’s status is controlled by the worst indicator status.\n\nIn the event that an indicator’s status is non-green, a list of impacts may be present in the indicator result which detail the functionalities that are negatively affected by the health issue.\nEach impact carries with it a severity level, an area of the system that is affected, and a simple description of the impact on the system.\n\nSome health indicators can determine the root cause of a health problem and prescribe a set of steps that can be performed in order to improve the health of the system.\nThe root cause and remediation steps are encapsulated in a diagnosis.\nA diagnosis contains a cause detailing a root cause analysis, an action containing a brief description of the steps to take to fix the problem, the list of affected resources (if applicable), and a detailed step-by-step troubleshooting guide to fix the diagnosed problem.\n\nNOTE: The health indicators perform root cause analysis of non-green health statuses. This can be computationally expensive when called frequently.\nWhen setting up automated polling of the API for health status, set verbose to false to disable the more expensive analysis logic.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      timeout: v.optional(TypesDurationSchema),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      cluster_name: v.string(),
      indicators: GlobalHealthReportIndicatorsSchema,
      status: v.optional(GlobalHealthReportIndicatorHealthStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getHealthReportFeature = os
  .route({
    method: 'GET',
    path: '/_health_report/{feature}',
    tags: ['health_report'],
    summary: 'Get the cluster health',
    description:
      'Get a report with the health status of an Elasticsearch cluster.\nThe report contains a list of indicators that compose Elasticsearch functionality.\n\nEach indicator has a health status of: green, unknown, yellow or red.\nThe indicator will provide an explanation and metadata describing the reason for its current health status.\n\nThe cluster’s status is controlled by the worst indicator status.\n\nIn the event that an indicator’s status is non-green, a list of impacts may be present in the indicator result which detail the functionalities that are negatively affected by the health issue.\nEach impact carries with it a severity level, an area of the system that is affected, and a simple description of the impact on the system.\n\nSome health indicators can determine the root cause of a health problem and prescribe a set of steps that can be performed in order to improve the health of the system.\nThe root cause and remediation steps are encapsulated in a diagnosis.\nA diagnosis contains a cause detailing a root cause analysis, an action containing a brief description of the steps to take to fix the problem, the list of affected resources (if applicable), and a detailed step-by-step troubleshooting guide to fix the diagnosed problem.\n\nNOTE: The health indicators perform root cause analysis of non-green health statuses. This can be computationally expensive when called frequently.\nWhen setting up automated polling of the API for health status, set verbose to false to disable the more expensive analysis logic.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    v.object({
      feature: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ]),
      timeout: v.optional(TypesDurationSchema),
      verbose: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      cluster_name: v.string(),
      indicators: GlobalHealthReportIndicatorsSchema,
      status: v.optional(GlobalHealthReportIndicatorHealthStatusSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
