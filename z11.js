function domainName(url) {
    url = url.replace(/^(https?:\/\/|ftp:\/\/)/, '')
    url = url.replace(/^www\./, '')
    let match = url.match(/^[^.\/:]+/)
    return match ? match[0] : ''
}