function isCacheValid(timestamp, ttl) {
    return Date.now() - timestamp < ttl;
}
