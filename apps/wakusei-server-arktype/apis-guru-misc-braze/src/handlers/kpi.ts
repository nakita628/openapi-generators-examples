import { os } from '@orpc/server'
import { type } from 'arktype'

export const getKpiDauDataSeries = os
  .route({
    method: 'GET',
    path: '/kpi/dau/data_series',
    tags: ['Export', 'KPI'],
    summary: 'Daily Active Users by Date',
    description:
      'This endpoint allows you to retrieve a daily series of the total number of unique active users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "dau" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({ 'length?': type('string'), 'ending_at?': type('string'), 'app_id?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKpiMauDataSeries = os
  .route({
    method: 'GET',
    path: '/kpi/mau/data_series',
    tags: ['Export', 'KPI'],
    summary: 'Monthly Active Users for Last 30 Days',
    description:
      'This endpoint allows you to retrieve a daily series of the total number of unique active users over a 30-day rolling window.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "mau" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({ 'length?': type('string'), 'ending_at?': type('string'), 'app_id?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKpiNewUsersDataSeries = os
  .route({
    method: 'GET',
    path: '/kpi/new_users/data_series',
    tags: ['Export', 'KPI'],
    summary: 'Daily New Users by Date',
    description:
      'This endpoint allows you to retrieve a daily series of the total number of new users on each date.\n\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "new_users" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({ 'length?': type('string'), 'ending_at?': type('string'), 'app_id?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKpiUninstallsDataSeries = os
  .route({
    method: 'GET',
    path: '/kpi/uninstalls/data_series',
    tags: ['Export', 'KPI'],
    summary: 'KPIs for Daily App Uninstalls by Date',
    description:
      'This endpoint allows you to retrieve a daily series of the total number of uninstalls on each date.\n\n## Response\n\n```json\nContent-Type: application/json\nAuthorization: Bearer YOUR-REST-API-KEY\n{\n    "message": (required, string) the status of the export, returns \'success\' when completed without errors,\n    "data" : [\n        {\n            "time" : (string) date as ISO 8601 date,\n            "uninstalls" : (int)\n        },\n        ...\n    ]\n}\n```',
  })
  .input(
    type({ 'length?': type('string'), 'ending_at?': type('string'), 'app_id?': type('string') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
