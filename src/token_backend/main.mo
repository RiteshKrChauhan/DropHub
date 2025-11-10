import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Iter "mo:base/Iter";
import Debug "mo:base/Debug";

persistent actor Token{
  let owner: Principal= Principal.fromText("aaaaa-aa"); // Replace with your Principal ID before deployment
  let totalSupply: Nat= 1000000000;
  let symbol: Text= "DRP";

  private var balanceEntries: [(Principal, Nat)] = [];

  private transient var balances= HashMap.HashMap<Principal, Nat>(1, Principal.equal, Principal.hash);
  if(balances.size() == 0){
    balances.put(owner, totalSupply);
  };

  public query func balanceOf(who: Principal) : async Nat {
    switch (balances.get(who)) {
      case (null) { 
        return 0; 
      };
      case (?balance) { 
        return balance; 
      };
    };
  };

  public query func getSymbol() : async Text {
    return symbol;
  };

  public shared(msg) func payOut(): async Text {
    Debug.print(debug_show(msg.caller));
    if(balances.get(msg.caller) == null){
      let amount= 10000;
      let result= await transfer(msg.caller, amount);
      return result;
    }
    else{
      return "Already claimed"
    }
  };

  public shared(msg) func transfer(to: Principal, amount: Nat): async Text {
    let fromBalance= await balanceOf(msg.caller);
    if (fromBalance < amount) {
      return "Insufficient funds";
    } 
    else{
      balances.put(msg.caller, fromBalance - amount);
      let toBalance = await balanceOf(to);
      balances.put(to, toBalance + amount);
      return "Transfer successful";
    }
  };

  system func preupgrade() {
    balanceEntries:= Iter.toArray(balances.entries());
  };

  system func postupgrade() {
    balances:= HashMap.fromIter<Principal, Nat>(balanceEntries.vals(), 1, Principal.equal, Principal.hash); 

    if(balances.size() == 0){
      balances.put(owner, totalSupply);
    } 
  };
}
