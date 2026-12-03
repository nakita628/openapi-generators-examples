import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from './components'

export const contract = {
  getEarlyDayMotionId: oc
    .route({
      method: 'GET',
      path: '/EarlyDayMotion/{id}',
      tags: ['Early Day Motions'],
      summary: 'Returns a single Early Day Motion by ID',
      description: 'Get a single Early Day Motion which has the ID specified.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema),
  getEarlyDayMotionsList: oc
    .route({
      method: 'GET',
      path: '/EarlyDayMotions/list',
      tags: ['Early Day Motions'],
      summary: 'Returns a list of Early Day Motions',
      description:
        'Get a list of Early Day Motions which meet the specified criteria. Only supports Published and Withdrawn status.',
    })
    .input(
      z.object({
        'parameters.edmIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'parameters.uINWithAmendmentSuffix': z.string().exactOptional(),
        'parameters.searchTerm': z.string().exactOptional(),
        'parameters.currentStatusDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.currentStatusDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.isPrayer': z.stringbool().exactOptional(),
        'parameters.memberId': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.includeSponsoredByMember': z.stringbool().exactOptional(),
        'parameters.tabledStartDate': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.tabledEndDate': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.statuses': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['Published', 'Withdrawn'])),
          )
          .exactOptional(),
        'parameters.orderBy': z
          .enum([
            'DateTabledAsc',
            'DateTabledDesc',
            'TitleAsc',
            'TitleDesc',
            'SignatureCountAsc',
            'SignatureCountDesc',
          ])
          .exactOptional(),
        'parameters.skip': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.take': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema),
  getOralquestionsList: oc
    .route({
      method: 'GET',
      path: '/oralquestions/list',
      tags: ['Oral Questions'],
      summary: 'Returns a list of oral questions',
      description: 'A list of oral questions meeting the specified criteria.',
    })
    .input(
      z.object({
        'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.questionType': z.enum(['Substantive', 'Topical']).exactOptional(),
        'parameters.oralQuestionTimeId': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.askingMemberIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'parameters.uINs': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'parameters.answeringBodyIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'parameters.skip': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.take': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema),
  getOralquestiontimesList: oc
    .route({
      method: 'GET',
      path: '/oralquestiontimes/list',
      tags: ['Oral Question Times'],
      summary: 'Returns a list of oral question times',
      description: 'A list of oral question times meeting the specified criteria.',
    })
    .input(
      z.object({
        'parameters.answeringDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.answeringDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.deadlineDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.deadlineDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.oralQuestionTimeId': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.answeringBodyIds': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        'parameters.skip': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        'parameters.take': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema),
}
