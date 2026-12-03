import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BusinessItemResourceCollectionSchema,
  BusinessItemResourceSchema,
  HouseSchema,
  LaidPaperTypeSchema,
  LayingBodyResourceCollectionSchema,
  ParliamentaryProcessSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentTypeSchema,
} from './components'

export const contract = {
  getApiV1BusinessItemId: oc
    .route({
      method: 'GET',
      path: '/api/v1/BusinessItem/{id}',
      tags: ['BusinessItem'],
      summary: 'Returns business item by ID.',
      successDescription: 'The requested business item',
    })
    .input(type({ id: type('string'), 'LaidPaper?': LaidPaperTypeSchema }))
    .output(BusinessItemResourceSchema),
  getApiV1LayingBody: oc
    .route({
      method: 'GET',
      path: '/api/v1/LayingBody',
      tags: ['LayingBody'],
      summary: 'Returns all laying bodies.',
      successDescription: 'Success',
    })
    .output(LayingBodyResourceCollectionSchema),
  getApiV1Procedure: oc
    .route({
      method: 'GET',
      path: '/api/v1/Procedure',
      tags: ['Procedure'],
      summary: 'Returns all procedures.',
      successDescription: 'Success',
    })
    .output(ProcedureResourceCollectionSchema),
  getApiV1ProcedureId: oc
    .route({
      method: 'GET',
      path: '/api/v1/Procedure/{id}',
      tags: ['Procedure'],
      summary: 'Returns procedure by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(ProcedureDetailsResourceSchema),
  getApiV1ProposedNegativeStatutoryInstrument: oc
    .route({
      method: 'GET',
      path: '/api/v1/ProposedNegativeStatutoryInstrument',
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns a list of proposed negative statutory instruments.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string'),
        'RecommendedForProcedureChange?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DepartmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'Skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
        'Take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
    )
    .output(ProposedNegativeStatutoryInstrumentResourceCollectionSchema),
  getApiV1ProposedNegativeStatutoryInstrumentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/ProposedNegativeStatutoryInstrument/{id}',
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns proposed negative statutory instrument by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(ProposedNegativeStatutoryInstrumentResourceSchema),
  getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems: oc
    .route({
      method: 'GET',
      path: '/api/v1/ProposedNegativeStatutoryInstrument/{id}/BusinessItems',
      tags: ['ProposedNegativeStatutoryInstrument'],
      summary: 'Returns business items belonging to a proposed negative statutory instrument.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(BusinessItemResourceCollectionSchema),
  getApiV1StatutoryInstrument: oc
    .route({
      method: 'GET',
      path: '/api/v1/StatutoryInstrument',
      tags: ['StatutoryInstrument'],
      summary: 'Returns a list of statutory instruments.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Name?': type('string'),
        'StatutoryInstrumentType?': StatutoryInstrumentTypeSchema,
        'ScheduledDebate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'MotionToStop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ConcernsRaisedByCommittee?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ParliamentaryProcessConcluded?': ParliamentaryProcessSchema,
        'DepartmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'House?': HouseSchema,
        'Skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
        'Take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
    )
    .output(StatutoryInstrumentResourceCollectionSchema),
  getApiV1StatutoryInstrumentId: oc
    .route({
      method: 'GET',
      path: '/api/v1/StatutoryInstrument/{id}',
      tags: ['StatutoryInstrument'],
      summary: 'Returns a statutory instrument by ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(StatutoryInstrumentResourceSchema),
  getApiV1StatutoryInstrumentIdBusinessItems: oc
    .route({
      method: 'GET',
      path: '/api/v1/StatutoryInstrument/{id}/BusinessItems',
      tags: ['StatutoryInstrument'],
      summary: 'Returns business items belonging to statutory instrument with ID.',
      successDescription: 'Success',
    })
    .input(type({ id: type('string') }))
    .output(BusinessItemResourceCollectionSchema),
}
