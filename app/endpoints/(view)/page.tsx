import { ApiResult, processResponse } from '@/app/lib/http-requests';
import config from '@/moonshot.config';
import { EndpointDetails } from './endpointDetails';
export const dynamic = 'force-dynamic';

async function fetchEndpoints() {
  const response = await fetch(
    `${config.webAPI.hostURL}${config.webAPI.basePathLLMEndpoints}`,
    { cache: 'no-store' }
  );
  const result = await processResponse<LLMEndpoint[]>(response);
  return result;
}

export default async function EndpointsHomepage() {
  const result = await fetchEndpoints();
  if ('error' in result) {
    throw result.error;
  }

  const allEndpoints = (result as ApiResult<LLMEndpoint[]>).data;
  if (!allEndpoints.length) {
    return (
      <p className="text-[0.95rem] text-moongray-300">
        No endpoints yet. Click &ldquo;Create New Endpoint&rdquo; to add one.
      </p>
    );
  }
  return <EndpointDetails endpoint={allEndpoints[0]} />;
}
