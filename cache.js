function isCacheValid(timestamp, ttl) {
    return Date.now() - timestamp < ttl;
}
function clearExpiredCache(items, ttl) {
    return items.filter(item => isCacheValid(item.timestamp, ttl));
}
