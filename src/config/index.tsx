const DEFAULT_PORT = 5000;

function readPort(): number {
    const rawPort = import.meta.env.VITE_API_PORT?.trim();

    if (!rawPort) {
        return DEFAULT_PORT;
    }

    const port = Number(rawPort);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error(`Invalid PORT "${rawPort}". Expected an integer between 1 and 65535.`);
    }

    return port;
}

export const env = {
    nodeEnv: import.meta.env.VITE_API_NODE_ENV ?? "production",
    backendUrl:import.meta.env.VITE_API_NODE_ENV ? import.meta.env.VITE_API_DEVELOPEMENT_BACKEND_URL : import.meta.env.VITE_API_PRODUCTION_BACKEND_URL,
    port: readPort(),
};
