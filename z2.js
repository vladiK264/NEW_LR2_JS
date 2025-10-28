function getNetworkAndHost(ip, subnet) {
    const ipOctets = ip.split('.').map(Number);
    const subnetOctets = subnet.split('.').map(Number);

    if (ipOctets.length !== 4 || subnetOctets.length !== 4 || 
        ipOctets.some(o => o < 0 || o > 255) || 
        subnetOctets.some(o => o < 0 || o > 255)) {
        throw new Error("Invalid IP or subnet format");
    }

    const networkOctets = [];
    const hostOctets = [];

    for (let i = 0; i < 4; i++) {
        const net = ipOctets[i] & subnetOctets[i];
        const host = ipOctets[i] & (~subnetOctets[i] & 255); // mask inverted and ANDed
        networkOctets.push(net);
        hostOctets.push(host);
    }

    return {
        networkBlock: networkOctets.join('.'),
        hostIdentifier: hostOctets.join('.')
    };
}

const result = getNetworkAndHost("192.168.2.1", "255.255.255.0");
console.log("Network Block:", result.networkBlock);
console.log("Host Identifier:", result.hostIdentifier);