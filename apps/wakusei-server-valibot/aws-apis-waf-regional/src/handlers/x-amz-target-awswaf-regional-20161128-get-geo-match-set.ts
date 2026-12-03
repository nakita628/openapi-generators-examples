import { os } from '@orpc/server'
import { GetGeoMatchSetRequestSchema, GetGeoMatchSetResponseSchema } from '../components'

export const postXAmzTargetAWSWAFRegional20161128GetGeoMatchSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_Regional_20161128.GetGeoMatchSet',
    description:
      '<note> <p>This is <b>AWS WAF Classic</b> documentation. For more information, see <a href="https://docs.aws.amazon.com/waf/latest/developerguide/classic-waf-chapter.html">AWS WAF Classic</a> in the developer guide.</p> <p> <b>For the latest version of AWS WAF</b>, use the AWS WAFV2 API and see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html">AWS WAF Developer Guide</a>. With the latest version, AWS WAF has a single set of endpoints for regional and global use. </p> </note> <p>Returns the <a>GeoMatchSet</a> that is specified by <code>GeoMatchSetId</code>.</p>',
    successDescription: 'Success',
  })
  .input(GetGeoMatchSetRequestSchema)
  .output(GetGeoMatchSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
