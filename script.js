const connectBtn = document.getElementById("connectBtn");
const statusText = document.getElementById("status");
const addressText = document.getElementById("address");
const networkText = document.getElementById("network");
const balanceText = document.getElementById("balance");
const identitasText = document.getElementById("identitas");

connectBtn.addEventListener("click", async () => {
  if (window.avalanche) {
    try {
      // TASK 1: Ambil Wallet Address
      const accounts = await window.avalanche.request({
        method: "eth_requestAccounts",
      });
      const walletAddress = accounts[0];
      addressText.innerText = walletAddress;

      // TASK 2: Deteksi Network (Chain ID)
      const chainId = await window.avalanche.request({
        method: "eth_chainId",
      });

      // 0xa869 adalah ID untuk Avalanche Fuji Testnet
      if (chainId === "0xa869") {
        networkText.innerText = "✅ Avalanche Fuji";
        statusText.innerText = "Connected ✅";
        statusText.style.color = "#4caf50";
      } else {
        networkText.innerText = "❌ Wrong Network";
        statusText.innerText = "Wrong Network";
        statusText.style.color = "#e84142";
      }

      // TASK 3: Ambil Balance & Tampilkan Identitas (WAJIB)
      const balanceWei = await window.avalanche.request({
        method: "eth_getBalance",
        params: [walletAddress, "latest"],
      });
      
      // Konversi saldo dari Wei ke AVAX
      const balanceEth = parseInt(balanceWei, 16) / Math.pow(10, 18);
      balanceText.innerText = balanceEth.toFixed(4);

      // Memasukkan Nama dan NIM kamu
      identitasText.innerHTML = "Muhammad Justin Hendarta - 241011402830";
      identitasText.style.fontWeight = "bold";

    } catch (error) {
      statusText.innerText = "Connection Failed ❌";
      console.error(error);
    }
  } else {
    alert("Core Wallet tidak ditemukan! Pastikan sudah install extension Core di Chrome.");
  }
});