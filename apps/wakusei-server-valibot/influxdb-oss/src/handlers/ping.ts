import { os } from '@orpc/server'

export const getPing = os
  .route({
    method: 'GET',
    path: '/ping',
    tags: ['Ping', 'System information endpoints'],
    summary: 'Get the status of the instance',
    description:
      "Retrieves the status and InfluxDB version of the instance.\n\nUse this endpoint to monitor uptime for the InfluxDB instance. The response\nreturns a HTTP `204` status code to inform you the instance is available.\n\n#### InfluxDB Cloud\n\n- Isn't versioned and doesn't return `X-Influxdb-Version` in the headers.\n\n#### Related guides\n\n- [Influx ping](https://docs.influxdata.com/influxdb/latest/reference/cli/influx/ping/)\n",
    successStatus: 204,
    successDescription: 'Success.\nHeaders contain InfluxDB version information.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
